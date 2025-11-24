# Use the latest LTS version of Node.js
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Install tzdata and set timezone
RUN apk add --no-cache tzdata
ENV TZ=Africa/Lagos

# Copy package.json
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install

# Copy the rest of your application files
COPY . .

# Define the command to run your app
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]