FROM python:3.11-slim

WORKDIR /app
COPY mqtt_worker.py /app/

RUN pip install --no-cache-dir "paho-mqtt<2.0.0"

CMD ["python", "mqtt_worker.py"]
