import path from 'path';
import { fileURLToPath } from 'url';
import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROTO_PATH = path.resolve(__dirname, '../../../../proto/wallet.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const walletProto = grpc.loadPackageDefinition(packageDefinition).wallet;

const WALLET_SERVICE_URL = process.env.WALLET_SERVICE_URL || 'localhost:50051';

const walletClient = new walletProto.WalletService(
  WALLET_SERVICE_URL,
  grpc.credentials.createInsecure()
);

export default walletClient;