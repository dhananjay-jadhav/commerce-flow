import { KafkaOptions, Transport } from '@nestjs/microservices';

export function kafkaServerOptions(clientId: string, groupId: string): KafkaOptions {
  const brokers = (process.env.KAFKA_BROKERS ?? 'localhost:9092')
    .split(',')
    .map((broker) => broker.trim());

  return {
    transport: Transport.KAFKA,
    options: {
      client: { clientId, brokers },
      consumer: { groupId },
      // Local single-broker learning environment only.
      subscribe: { fromBeginning: true },
    },
  };
}

export function kafkaClientOptions(clientId: string, groupId: string): KafkaOptions {
  const brokers = (process.env.KAFKA_BROKERS ?? 'localhost:9092')
    .split(',')
    .map((broker) => broker.trim());

  return {
    transport: Transport.KAFKA,
    options: {
      client: { clientId, brokers },
      consumer: { groupId },
    },
  };
}
