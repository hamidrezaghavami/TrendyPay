import path from 'path';
import { fileURLToPath } from 'url';
import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROTO_PATH = path.resolve(__dirname, '../../../../proto/payment.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const paymentProto = grpc.loadPackageDefinition(packageDefinition).payment;

const PAYMENT_SERVICE_URL = process.env.PAYMENT_SERVICE_URL || 'localhost:50053';

const paymentClient = new paymentProto.PaymentService(
  PAYMENT_SERVICE_URL,
  grpc.credentials.createInsecure()
);

export default paymentClient;