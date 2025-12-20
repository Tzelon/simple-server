import Fastify from "fastify";

const fastify = Fastify({
  logger: true,
});

const wordsArray = ["apple", "banana", "cherry", "date", "elderberry", "fig", "grape", "honeydew", "kiwi", "lemon"];

fastify.get("/api", async function (request, reply) {
  return { hello: "this is a response from the api" };
});

fastify.get("/api/slug", async function (request, reply) {
  const words = parseInt(request.query.words) || 1;
  if (words < 1 || words > 10) {
    return { error: "words must be between 1 and 10" };
  }
  const delimiter = request.query.delimiter || "-";
  const selected = [];
  for (let i = 0; i < words; i++) {
    selected.push(wordsArray[Math.floor(Math.random() * wordsArray.length)]);
  }
  return { slug: selected.join(delimiter) };
});

const start = async () => {
  try {
    fastify.log.info("Starting api server ...");
    await fastify.listen({ port: 8080, host: "::" });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
