# --- Stage 1: Build and collect static files ---
FROM python:3.12 as builder

WORKDIR /app

# Install Poetry and project dependencies
COPY poetry.lock pyproject.toml /app/
RUN pip install poetry && poetry config virtualenvs.create false \
    && poetry install --no-interaction --no-ansi

# Copy the rest of your project files
COPY . /app/

# Set dummy env for static file collection
ENV DJANGO_SECRET_KEY=dummyduringbuild
ENV DJANGO_DEBUG=False

# Collect static files
RUN python manage.py collectstatic --noinput

# --- Stage 2: Production image ---
FROM python:3.12

WORKDIR /app

# Install Poetry (again for this stage)
RUN pip install poetry

# Copy project and static files from builder
COPY --from=builder /app /app
COPY --from=builder /app/static /app/static

# Install all dependencies in the production container
RUN poetry config virtualenvs.create false && poetry install --no-interaction --no-ansi

EXPOSE 8000

# Run gunicorn
CMD ["gunicorn", "parkingbnb.wsgi:application", "--bind", "0.0.0.0:8000"]
