import os
import json
import time
import random
import paho.mqtt.client as mqtt

MQTT_HOST = os.getenv("MQTT_BROKER_HOST", "mqtt-broker")
MQTT_PORT = int(os.getenv("MQTT_BROKER_PORT", "1883"))

def spin_wheel():
    number = random.randint(0, 36)
    if number == 0:
        color = "green"
    else:
        color = "red" if number in (
            1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36
        ) else "black"
    return {"number": number, "color": color}

def calculate_win(result, bet_type, bet_value, bet_amount):
    if bet_type == "number" and result["number"] == bet_value:
        return bet_amount * 35
    elif bet_type == "color" and result["color"] == bet_value:
        return bet_amount * 2 
    else:
        return 0

def publish_result(client, result):
    client.publish("roulette/result", json.dumps(result), qos=2)
    print(f"[WORKER] Published → roulette/result: {result}")

def on_connect(client, userdata, flags, rc):
    print("Worker connected to MQTT broker with rc=", rc)
    client.subscribe("roulette/spin", qos=2)
    print("Subscribed to roulette/spin")

def on_message(client, userdata, msg):
    print("[WORKER] Spin request received")
    try:
        payload = json.loads(msg.payload.decode())
        bet_amount = payload.get("bet_amount", 0)
        bet_type = payload.get("bet_type") 
        bet_value = payload.get("bet_value")
        print(f"[WORKER] Player bet: {bet_amount} on {bet_type}={bet_value}")
    except Exception as e:
        print("[WORKER] Invalid payload", e)
        bet_amount = 0
        bet_type = None
        bet_value = None

    result = spin_wheel()
    win_amount = calculate_win(result, bet_type, bet_value, bet_amount)
    result["bet_amount"] = bet_amount
    result["bet_type"] = bet_type
    result["bet_value"] = bet_value
    result["win_amount"] = win_amount

    publish_result(client, result)

def main():
    client = mqtt.Client("roulette-worker")
    client.on_connect = on_connect
    client.on_message = on_message

    client.connect(MQTT_HOST, MQTT_PORT)
    client.loop_start()

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        pass
    finally:
        client.loop_stop()
        client.disconnect()

if __name__ == "__main__":
    main()
