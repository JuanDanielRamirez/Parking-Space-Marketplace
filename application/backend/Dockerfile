FROM python:3.12
WORKDIR /app
COPY poetry.lock pyproject.toml /app/
RUN pip install poetry && poetry config virtualenvs.create false && poetry install --no-interaction --no-ansi
COPY . /app/
RUN python manage.py collectstatic --noinput
EXPOSE 8000
CMD ["gunicorn", "parkingbnb.wsgi:application", "--bind", "0.0.0.0:8000"]

