import { defineBackend } from "@aws-amplify/backend";
import { data } from "./data/resource";
import { PolicyStatement } from "aws-cdk-lib/aws-iam";
import { auth } from "./auth/resource";

const backend = defineBackend({
  auth,
  data,
});

const bedrockDataSource = backend.data.resources.graphqlApi.addHttpDataSource(
  "bedrockDS",
  "https://bedrock-runtime.us-east-1.amazonaws.com",
  {
    authorizationConfig: {
      signingRegion: "eu-west-2",
      signingServiceName: "bedrock",
    },
  }
);

bedrockDataSource.grantPrincipal.addToPrincipalPolicy(
  new PolicyStatement({
    resources: [
      "arn:aws:bedrock:eu-west-2::foundation-model/mistral.mistral-7b-instruct-v0:2",
    ],
    actions: ["bedrock:InvokeModel"],
    
  })
);

/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
defineBackend({
  auth,
  data,
});
 */
