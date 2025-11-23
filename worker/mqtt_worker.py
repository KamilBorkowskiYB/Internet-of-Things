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

    return {
        "number": number,
        "color": color
    }

def publish_result(client, result):
    client.publish("roulette/result", json.dumps(result), qos=2)
    print(f"[WORKER] Published → roulette/result: {result}")

def on_connect(client, userdata, flags, rc):
    print("Worker connected to MQTT broker with rc=", rc)
    client.subscribe("roulette/spin", qos=2)
    print("Subscribed to roulette/spin")

def on_message(client, userdata, msg):
    print("[WORKER] Spin request received")
    result = spin_wheel()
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
