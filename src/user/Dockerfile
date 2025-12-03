FROM golang:1.25.3
WORKDIR /app
COPY . .
RUN go build -o server .
EXPOSE 4002
CMD ["./server"]
