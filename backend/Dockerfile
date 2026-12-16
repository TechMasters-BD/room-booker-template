FROM python:3.12-slim
WORKDIR /app
COPY pyproject.toml ./
COPY roombooker ./roombooker
RUN pip install --no-cache-dir ".[postgres]"
EXPOSE 8000
CMD ["uvicorn", "roombooker.api:app", "--host", "0.0.0.0", "--port", "8000"]
