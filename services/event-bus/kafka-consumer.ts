// ShopFusion OS - Quantum-Scale Event Streaming
// Enterprise Kafka Consumer & Event Bus Router

import { Kafka, Consumer, EachMessagePayload } from 'kafkajs';
import { shopFusionSwarm } from '../ai-swarm/orchestrator';

class ShopFusionEventBus {
  private kafka: Kafka;
  private consumer: Consumer;

  constructor() {
    this.kafka = new Kafka({
      clientId: 'shopfusion-os-core',
      brokers: process.env.KAFKA_BROKERS?.split(',') || ['kafka:9092'],
      retry: {
        initialRetryTime: 100,
        retries: 8
      }
    });

    this.consumer = this.kafka.consumer({ groupId: 'os-singularity-group' });
  }

  async connectAndSubscribe() {
    try {
      await this.consumer.connect();
      console.log('[Event Bus] 🌌 Connected to ShopFusion Global Event Stream.');

      // Subscribe to core neural pathways
      await this.consumer.subscribe({ topic: 'commerce.orders.created', fromBeginning: false });
      await this.consumer.subscribe({ topic: 'logistics.rider.telemetry', fromBeginning: false });
      await this.consumer.subscribe({ topic: 'ai.memory.sync', fromBeginning: false });
      await this.consumer.subscribe({ topic: 'security.anomaly.detected', fromBeginning: false });

      await this.consumer.run({
        eachMessage: async (payload: EachMessagePayload) => {
          this.routeEventToSwarm(payload);
        },
      });
    } catch (error) {
      console.error('[Event Bus] Critical Error connecting to stream:', error);
      // Trigger Self-Healing Kubernetes Restart
    }
  }

  private routeEventToSwarm({ topic, partition, message }: EachMessagePayload) {
    if (!message.value) return;
    
    const eventData = JSON.parse(message.value.toString());
    
    // Route Quantum Events into the Autonomous AI Swarm
    switch (topic) {
      case 'commerce.orders.created':
        console.log(`[Event Bus] 🛒 Order event routed to Swarm.`);
        shopFusionSwarm.triggerEvent('order_placed', eventData);
        break;

      case 'logistics.rider.telemetry':
        // High-frequency telemetry ingestion (Digital Twin sync)
        break;

      case 'ai.memory.sync':
        console.log(`[Event Bus] 🧠 Global AI Memory sync event received.`);
        break;
        
      case 'security.anomaly.detected':
        shopFusionSwarm.triggerEvent('fraud_detected', eventData);
        break;

      default:
        console.warn(`[Event Bus] Unhandled stream topic: ${topic}`);
    }
  }
}

export const globalEventBus = new ShopFusionEventBus();
