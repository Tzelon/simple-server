import Fastify from "fastify";
import { generateBranchName, generateMultipleBranchNames } from "./branchGenerator.js";

const fastify = Fastify({
  logger: true,
});

fastify.get("/api", async function (request, reply) {
  return { hello: "this is a response from the api" };
});

fastify.get("/api/branch/random", async function (request, reply) {
  const { includePrefix, includeNumber, separator } = request.query;

  const options = {
    includePrefix: includePrefix !== 'false',
    includeNumber: includeNumber !== 'false',
    separator: separator || '-'
  };

  const branchName = generateBranchName(options);
  return { branchName };
});

fastify.get("/api/branch/random/multiple", async function (request, reply) {
  const { count, includePrefix, includeNumber, separator } = request.query;

  const options = {
    includePrefix: includePrefix !== 'false',
    includeNumber: includeNumber !== 'false',
    separator: separator || '-'
  };

  const branchCount = parseInt(count) || 5;
  const branchNames = generateMultipleBranchNames(branchCount, options);
  return { branchNames, count: branchNames.length };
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
