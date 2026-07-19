FROM node

WORKDIR /app

COPY package.json /app

RUN npm install

COPY . /app

# EXPOSE 80  # old code

# ENV PORT 80 # new code with only ENV 

#sAME CODE WITH ARG
ARG DEFAULT_PORT=80
ENV PORT $DEFAULT_PORT

EXPOSE $PORT

# VOLUME [ "/app/feedback" ]

# CMD [ "node","app.js" ]
CMD [ "npm","start" ]