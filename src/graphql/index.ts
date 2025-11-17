import { GraphQLSchema } from "graphql";
import { makeExecutableSchema } from "graphql-tools";
import "graphql-import-node";
import * as rootSchema from "./schemas/schema.graphql";
import resolvers from "./resolvers/resolverMap";

export const schema: GraphQLSchema = makeExecutableSchema({
    typeDefs: [
        rootSchema
    ],
     resolvers:resolvers
});
