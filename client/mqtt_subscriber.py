import os
import json
import requests
import paho.mqtt.client as mqtt

MQTT_HOST = os.getenv("MQTT_BROKER_HOST", "mqtt-broker")
MQTT_PORT = int(os.getenv("MQTT_BROKER_PORT", "1883"))
FASTAPI_HOST = os.getenv("FASTAPI_HOST", "fastapi")
FASTAPI_PORT = os.getenv("FASTAPI_PORT", "8000")

def on_connect(client, userdata, flags, rc):
    print("Subscriber connected with rc=", rc)
    client.subscribe("roulette/result", qos=2)
    client.subscribe("roulette/delete-history", qos=1)
    client.subscribe("roulette/deposit", qos=2)
    print("Subscribed to roulette/result")

def on_message(client, userdata, msg):
    topic = msg.topic
    payload = msg.payload.decode()

    if topic == "roulette/result":
        result = json.loads(payload)
        bet_amount = result.get("bet_amount", 0)
        win_amount = result.get("win_amount", 0)

        try:
            url_spin = f"http://{FASTAPI_HOST}:{FASTAPI_PORT}/add-spin"
            requests.post(url_spin, json=result)

            url_balance = f"http://{FASTAPI_HOST}:{FASTAPI_PORT}/deposit"
            net_change = win_amount - bet_amount
            if net_change != 0:
                requests.post(url_balance, json={"amount": net_change})
            
            print(f"[SUBSCRIBER] Spin processed. Bet: {bet_amount}, Win: {win_amount}, Net: {net_change}")
        except Exception as e:
            print(f"[SUBSCRIBER] Error processing spin: {e}")


    elif topic == "roulette/delete-history":
        try:
            url = f"http://{FASTAPI_HOST}:{FASTAPI_PORT}/delete-history"
            r = requests.post(url)
            r.raise_for_status()
            print("[SUBSCRIBER] History deleted via FastAPI")
        except Exception as e:
            print(f"[SUBSCRIBER] Error deleting history: {e}")

    elif topic == "roulette/deposit":
        try:
            payload = json.loads(msg.payload.decode())
            url = f"http://{FASTAPI_HOST}:{FASTAPI_PORT}/deposit"
            r = requests.post(url, json={"amount": 250})
            r.raise_for_status()
            print(f"[SUBSCRIBER] Deposited 250 to balance")
        except Exception as e:
            print(f"[SUBSCRIBER] Error depositing: {e}")


def main():
    client = mqtt.Client("roulette-result-subscriber")
    client.on_connect = on_connect
    client.on_message = on_message

    client.connect(MQTT_HOST, MQTT_PORT)
    client.loop_forever()

if __name__ == "__main__":
    main()
