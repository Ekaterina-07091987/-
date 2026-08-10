import { WebSocketServer } from "ws";
import { WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

const symbols = [
  "btcusdt",
  "ethusdt",
  "ltcusdt",
  "bnbusdt",
  "xrpusdt",
  "adausdt",
  "dogeusdt",
  "solusdt",
];

const streams = symbols.map((s) => `${s}@ticker`).join("/");
const binanceUrl = `wss://stream.binance.com:9443/stream?streams=${streams}`;

let binanceSocket;

function connectToBinance() {
  binanceSocket = new WebSocket(binanceUrl);

  binanceSocket.onmessage = (event) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(event.data);
      }
    });
  };

  binanceSocket.onerror = (error) => {
    console.error("Ошибка соединения с Binance:", error);
  };

  binanceSocket.onclose = () => {
    console.log("Соединение с биржей закрыто. Попытка переподключения...");
    setTimeout(connectToBinance, 5000);
  };

  binanceSocket.onopen = () => {
    console.log("Подключено к Binance stream");
  };
}

connectToBinance();

console.log("WebSocket сервер запущен на порту 8080");

wss.on("connection", (ws) => {
  console.log("Новый клиент подключился");

  ws.on("close", () => {
    console.log("Клиент отключился");
  });
});
binanceSocket.onclose = () => {
    console.log("Соединение с биржей закрыто");
};
console.log("WebSocket сервер запущен на порту 8080");

wss.on("connection", (ws) => {
    console.log("новый клиент подключился");

    ws.on("close",() =>{
        console.log("клиент отключился");
    });
});
