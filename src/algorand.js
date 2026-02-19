import algosdk from "algosdk";

const algodServer = "https://testnet-api.algonode.cloud";
const indexerServer = "https://testnet-idx.algonode.cloud";

export const algodClient = new algosdk.Algodv2("", algodServer, "");
export const indexerClient = new algosdk.Indexer("", indexerServer, "");
