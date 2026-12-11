# Containers

This section will cover a basic setup to create a container image.
A Container is a lightweight, isolated, silo that runs on a host Operating System (OS). A container is used to run an application in user mode, on the host OS, containing only the app, api and services needed to run.
A Container manager, such as Kubernetes or Docker, can be used to deploy individual containers from an Image.
You can create a sort of blueprint for your container, called an Image, which can then be used by the Docker to deploy Containers. An Image cannot be changed once it has been created, it is portable and can be shared to easily replicate the same conditions across multiple machines.

## Table Of Contents

[**Introduction**](#containers)

[**Quickstart**](#quickstart)

[**Creating a Dockerfile**](#creating-a-dockerfile)

[**Sample entrypoint shell script**](#sample-entrypoint-shell-script)

[**Building an image**](#building-an-image)

[**Running an image**](#running-an-image)

[**Other Resources**](#other-resources)

## Quickstart

1. To create containers and images, make sure you have a container management software installed on your system. Some examples are Docker or Kubernetes. In this case, we will use Docker Desktop for windows.

2. Have your project setup and create a Dockerfile

3. Once your Dockerfile is setup, you can create your image using the following command: [**Building an Image**](#building-an-image)

4. Install Django in you venv: pip install django or python -m pip install django

## Creating a Dockerfile

A Dockerfile is essentially a list of instructions (commands) to build an image.

1. The first line in your Dockerfile should be the base image to use to create your image:

```bash
    FROM python:3.12-alpine
```

2. Next you will need the directory variable to encapsulate all application specific files/assets into a seperate folder on the system. It is good practice to create an app directory in the root and must be an absolute path.

```bash
WORKDIR /app
```

3. The next live tells the build to copy relevant files and assets from the Host during the build process

```bash
COPY . $WORKDIR
```

4. On this line we will make sure the dependencies for the application gets installed
    - we also want to make sure the container entrypoint is setup correctly for django so we must add the second line that will point to the entrypoint shell script. This is not necessary for a flask setup.

```bash
RUN python -m pip install -r requirements.txt \
    && chmod +x /app/container-entrypoint.sh
```

5. We can define some environment variables to be passed into the shell script with the following keyword:

```bash
ENV APP_PORT="8080" \
    DJANGO_SUPERUSER_USERNAME="admin" \
    DJANGO_SUPERUSER_EMAIL="admin@mail.com" \
    DJANGO_SUPERUSER_PASSWORD="password" \
```

6. On this line we can say what ports our application is listening on

```bash
EXPOSE $APP_PORT
```

7. Finally we will setup what should be executed when the container is launched. The first path will tell the build where to find the required files, - c tells the builder that the next line is a command to be executed.

- this is an example entry point for a flask container:

```bash
ENTRYPOINT ["/bin/sh", "-c", "python -m flask --app src/app run --host=0.0.0.0"]
```

- this is an example entrypoint for a django container:

```bash
ENTRYPOINT [ "/bin/sh", "-c", "/app/container-entrypoint.sh" ]
```

## Sample entrypoint shell script

An example entrypoint shell script for Django contains the basic setup commands to migrate the DB, create a superuser and run the server.

```bash
python manage.py collectstatic --noinput

python manage.py makemigrations
python manage.py migrate

python manage.py createsuperuser --no-input

# APP_PORT variable must be present in env
python manage.py runserver 0.0.0.0:${APP_PORT}
```

## Building an image

Once the Dockerfile is complete, we can create an image by running the build command:

```bash
docker build -t demo-app -f ./Dockerfile .
```

:::info
-t - tag to build the image with (image name or version)
-f - instruction file to build the image with
:::

## Running an image

When you want to run your image in a container you can use the following command:

```bash
docker run -it --rm -p 4321:5000 demo-app
```

:::info
-it - marks the command as interactive, accepting user input
--rm - automatically removes the container and associations when it exits
-p - port mapping (left our machine, right port defined in dockerfile)
:::

to test if your image is running correctly you can run it in the browser through

```bash
loaclhost:4321
```

## Other Resources

You can find documentation on creating Dockerfiles here:  [https://docs.docker.com/reference/dockerfile](https://docs.docker.com/reference/dockerfile) and specific docker commands here:  [https://docs.docker.com/reference/cli/docker/](https://docs.docker.com/reference/cli/docker/)
