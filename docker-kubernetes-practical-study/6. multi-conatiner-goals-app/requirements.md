This project needs to be set up in a way that it should:
1. run react at a different docker container.
2. Run node backednd on a different docker container.
3. Run mongodb on a 3rd container.

The 3 containers should connect with each other via containers and the code should always be in connected mode,(I.e the local changes shoudl reflect instantly)

Solution:
1. for mongodb => use the proper exposed image from mongo official, rename conatiner and use it.
docker run -name mongodb --rm -d -p 27017:27017 mongodb

2. for node app:
    1. we need live relaoding and change reflection so need to use a bind mount and attach the  code to the container for instant changes.

    docker image prune -a -> deletesa ny older images if exists.

    docker build -t goals-node .

    docker run --rm -name goals-be -d -p 80:80 goals-node (this will fail as node is) fix-> application has localhot but we need to replace it with host.docker.internal


    2. Add it to a network so that we can access both the be services (node and mongoDb)
    3. Check the services are able to communicate now, and then proceed with front end deployment.

