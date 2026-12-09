Utility container: A container whose sole purpose is to be acting as a utility i e. 
A base image predefined imaged container which helps in performing some baic task 
and contribute in overall system architeture.

For the sample refer to dockerfile written in this folder.
It basically uses node image from docker hub and create a container out  of it.
with 2 commands in it for sample 1. change thw working direcoty to app and 

then accept the next commands from users where npm sets as the first command say we pass runtime argument as "init" 
it will be executed as "npm init" if we say pass 2 arguments:-> init and install then
     npm init npm install will be executed.

Now to run it normally we might use
docker run --rm -d -v ./:/app node <user command as run time argument) say init.
-it(for accepting inputs from user in interactive mode)

And will be using docker compose to make the container up down or new commands like run, run -d or exec
Creadted a docker-compose file for achieving the same
so docker-compose command would be simple. 

but what will it be ? ->  and can we pass in direclty our runtime arguments say init?
docker-compose up init .
Yes it works but since node is a basic image and it is not waiting for any user input and thus container stops running instantly.
with up command we cannot simply pass in use r input say runtime arguments

Now what to do?
Use docker-compose "run" -> 
run helps to run a single service from our compose file : Name should be exact.

say we defined service name as "npm": so we can use docker-compose run npm init -> 
this will accept the input and waits for the command to execute properly.
But this also stops the container instantly as the command executes fully.

Still what if we want to make the container still be up.
docker-compose run --rm -d -it npm init
