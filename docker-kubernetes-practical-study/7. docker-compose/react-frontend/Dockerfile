FROM node:22

WORKDIR /app

COPY ./goals-app/package.json .

RUN npm install

COPY ./goals-app .

EXPOSE 5173 

CMD [ "npm","run","dev", "--", "--host", "0.0.0.0"]
