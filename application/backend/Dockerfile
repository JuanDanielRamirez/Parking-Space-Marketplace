FROM python:3.12 as builder

WORKDIR /app

COPY poetry.lock pyproject.toml /app/
RUN pip install poetry && poetry config virtualenvs.create false \
    && poetry install --no-interaction --no-ansi

COPY . /app/

ENV DJANGO_SECRET_KEY=dummyduringbuild
ENV DJANGO_DEBUG=False

RUN python manage.py collectstatic --noinput

FROM python:3.12

WORKDIR /app

RUN pip install poetry

COPY --from=builder /app /app
COPY --from=builder /app/static /app/static

RUN poetry config virtualenvs.create false && poetry install --no-interaction --no-ansi

EXPOSE 8000

CMD ["gunicorn", "parkingbnb.wsgi:application", "--bind", "0.0.0.0:8000"]
