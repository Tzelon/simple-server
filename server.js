import Fastify from "fastify";

const fastify = Fastify({
  logger: true,
});

fastify.get("/api", async function (request, reply) {
  return { hello: "this is a response from the api" };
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
