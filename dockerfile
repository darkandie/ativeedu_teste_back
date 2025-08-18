FROM node:22-alpine as development

WORKDIR /app

COPY . .
RUN npm install --quiet --no-optional --no-fund --loglevel=error

RUN yarn build

EXPOSE 3000

CMD [ "yarn", "start:dev" ]