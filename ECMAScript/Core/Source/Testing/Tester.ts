namespace Tester {

  export type Implementation<GeneratorType, Options> =

      Readonly<{
        instanceCreator: InstanceCreator<GeneratorType, Options>;
        nameForLogging: string;
      }>;

  export type InstanceCreator<GeneratorType, Options> = (options: Options) => Promise<GeneratorType>;

  export type Hooks =

      Readonly<{
        beforeAll?: () => Promise<void>;
        beforeEach?: () => Promise<void>;
        afterEach?: () => Promise<void>;
        afterAll?: () => Promise<void>;
      }>;

}


export default Tester;
