FROM python:3.11-slim

WORKDIR /app
COPY mqtt_subscriber.py /app/

RUN pip install --no-cache-dir "paho-mqtt<2.0.0" requests

CMD ["python", "mqtt_subscriber.py"]
