import { AbandonedIDsCaseTester } from "@yamato-daiwa/serial-unique-identifiers";
import TestableIoredisSerialNanoIDsGenerator from "./TestableImplementations/TestableIoredisSerialNanoIDsGenerator";
import Redis from "ioredis";


const ioredisInstance: Redis = new Redis();

AbandonedIDsCaseTester.test(
  [
    {
      nameForLogging: TestableIoredisSerialNanoIDsGenerator.name,
      instanceCreator:
          async (options: AbandonedIDsCaseTester.InstanceCreator.Options):
              Promise<TestableIoredisSerialNanoIDsGenerator> =>
                  TestableIoredisSerialNanoIDsGenerator.initialize({ ...options, ioredisInstance })
    }
  ],
  {
    async afterAll(): Promise<void> {
      await ioredisInstance.flushdb();
      ioredisInstance.disconnect();
      return Promise.resolve();
    }
  }
);
