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
    print("Subscribed to roulette/result")

def on_message(client, userdata, msg):
    result = json.loads(msg.payload.decode())

    try:
        url = f"http://{FASTAPI_HOST}:{FASTAPI_PORT}/add-spin"
        r = requests.post(url, json=result)
        r.raise_for_status()
        print(f"[SUBSCRIBER] Saved spin to FastAPI: {result}")
    except Exception as e:
        print(f"[SUBSCRIBER] Error saving spin: {e}")

def main():
    client = mqtt.Client("roulette-result-subscriber")
    client.on_connect = on_connect
    client.on_message = on_message

    client.connect(MQTT_HOST, MQTT_PORT)
    client.loop_forever()

if __name__ == "__main__":
    main()
