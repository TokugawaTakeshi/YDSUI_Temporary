import type { TestableSerialNanoIDsGenerator } from "../TestableSerialNanoIDsGenerator";
import type Tester from "../Tester";
import { FIXED_CHARACTERS_COUNT_IN_NANO_ID } from "fundamental-constants";
import { Logger } from "@yamato-daiwa/es-extensions";
import Testing from "node:test";
import Assert from "node:assert";


class AbandonedIDsCaseTester {

  public static test(
    implementations:
        ReadonlyArray<Tester.Implementation<TestableSerialNanoIDsGenerator, AbandonedIDsCaseTester.InstanceCreator.Options>>,
    hooks?: Tester.Hooks
  ): void {

    Testing.before(hooks?.beforeAll);

    Testing.beforeEach(hooks?.beforeEach);

    Testing.

        describe(
          "Abandoned IDs...",
          async (): Promise<void> => {

            /* [ Approach ] No parallel tests allowed here because passed implementations may conflict for same data source. */
            await Testing.describe(
              "... has been set initially",
              async (): Promise<void> => {

                for (const { instanceCreator: createInstance, nameForLogging: implementationNameForLogging } of implementations) {

                  /* eslint-disable-next-line no-await-in-loop --
                   * No parallel tests allowed here because passed implementations may conflict for same data source. */
                  await Testing.test(
                    implementationNameForLogging,
                    async (): Promise<void> => {

                      function getConstantIssuedButWillNotBeUsedIDs(): Set<string> {
                        return new Set<string>([
                          `${ new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A").join("") }B`,
                          `${ new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A").join("") }C`
                        ]);
                      }

                      const serialNanoID_Generator: TestableSerialNanoIDsGenerator =

                          await createInstance({
                            initialPositions: [ ...new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A"), "D" ],
                            issuedButWillNotBeUsedIDs: getConstantIssuedButWillNotBeUsedIDs()
                          });

                      const firstID__expectedToBePreviouslyIssued: string = await serialNanoID_Generator.generateOne();
                      const secondID__expectedToBePreviouslyIssued: string = await serialNanoID_Generator.generateOne();
                      const thirdID__expectedToBeNew: string = await serialNanoID_Generator.generateOne();

                      /* [ Approach ]
                      * The `AAAAAAAAAAAAAAAAAAAAB` -> `AAAAAAAAAAAAAAAAAAAAC` order can not bee guaranteed because
                      *   storage order is implementation dependent. */
                      const confirmedIssuedButWillNotBeUsedIDs: Set<string> = getConstantIssuedButWillNotBeUsedIDs();

                      await Testing.test(
                        "1st ID has been issued from unused ones as expected",
                        (): void => {

                          Assert.strictEqual(
                            confirmedIssuedButWillNotBeUsedIDs.has(firstID__expectedToBePreviouslyIssued),
                            true
                          );

                          /* [ Theory ]
                           * This part will be executed if `firstID__expectedToBePreviouslyIssued` presents among
                           *    `confirmedIssuedButWillNotBeUsedIDs`. */
                          confirmedIssuedButWillNotBeUsedIDs.delete(firstID__expectedToBePreviouslyIssued);

                        }
                      );

                      await Testing.test(
                        "2nd ID has been issued from unused ones as expected",
                        (): void => {

                          Assert.deepStrictEqual(
                            confirmedIssuedButWillNotBeUsedIDs.has(secondID__expectedToBePreviouslyIssued),
                            true
                          );

                          /* [ Theory ]
                           * This part will be executed if `secondID__expectedToBePreviouslyIssued` presents among
                           *    `confirmedIssuedButWillNotBeUsedIDs`. */
                          confirmedIssuedButWillNotBeUsedIDs.delete(secondID__expectedToBePreviouslyIssued);

                        }
                      );

                      await Testing.test(
                        "3rd ID has not been issued from current positions as expected",
                        (): void => {
                          Assert.deepStrictEqual(
                            thirdID__expectedToBeNew,
                            `${ new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A").join("") }D`
                          );
                        }
                      );

                    }
                  );

                }

              }
            );

            /* [ Approach ] No parallel tests allowed here because passed implementations may conflict for same data source. */
            await Testing.describe(
              "... has been reported",
              async (): Promise<void> => {

                for (const { instanceCreator: createInstance, nameForLogging: implementationNameForLogging } of implementations) {

                  /* eslint-disable-next-line no-await-in-loop --
                   * No parallel tests allowed here because passed implementations may conflict for same data source. */
                  await Testing.test(
                    implementationNameForLogging,
                    async (): Promise<void> => {

                      function getConstantIssuedButWillNotBeUsedIDs(): Set<string> {
                        return new Set<string>([
                          `${ new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A").join("") }B`,
                          `${ new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A").join("") }C`
                        ]);
                      }

                      const serialNanoID_Generator: TestableSerialNanoIDsGenerator =

                          await createInstance({
                            initialPositions: [ ...new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A"), "D" ]
                          });


                      await serialNanoID_Generator.reportIssuedButWillNotBeUsedIDs([
                        ...getConstantIssuedButWillNotBeUsedIDs()
                      ]);

                      const firstID__expectedToBePreviouslyIssued: string = await serialNanoID_Generator.generateOne();
                      const secondID__expectedToBePreviouslyIssued: string = await serialNanoID_Generator.generateOne();
                      const thirdID__expectedToBeNew: string = await serialNanoID_Generator.generateOne();

                      /* [ Approach ]
                      * The `AAAAAAAAAAAAAAAAAAAAB` -> `AAAAAAAAAAAAAAAAAAAAC` order can not bee guaranteed because
                      *   storage order is implementation dependent. */
                      const confirmedIssuedButWillNotBeUsedIDs: Set<string> = getConstantIssuedButWillNotBeUsedIDs();

                      await Testing.test(
                        "1st ID has been issued from unused ones as expected",
                        (): void => {

                          Assert.strictEqual(
                            confirmedIssuedButWillNotBeUsedIDs.has(firstID__expectedToBePreviouslyIssued),
                            true
                          );

                          /* [ Theory ]
                           * This part will be executed if `firstID__expectedToBePreviouslyIssued` presents among
                           *    `confirmedIssuedButWillNotBeUsedIDs`. */
                          confirmedIssuedButWillNotBeUsedIDs.delete(firstID__expectedToBePreviouslyIssued);

                        }
                      );

                      await Testing.test(
                        "2nd ID has been issued from unused ones as expected",
                        (): void => {

                          Assert.deepStrictEqual(
                            confirmedIssuedButWillNotBeUsedIDs.has(secondID__expectedToBePreviouslyIssued),
                            true
                          );

                          /* [ Theory ]
                           * This part will be executed if `secondID__expectedToBePreviouslyIssued` presents among
                           *    `confirmedIssuedButWillNotBeUsedIDs`. */
                          confirmedIssuedButWillNotBeUsedIDs.delete(secondID__expectedToBePreviouslyIssued);

                        }
                      );

                      await Testing.test(
                        "3rd ID has not been issued from current positions as expected",
                        (): void => {
                          Assert.deepStrictEqual(
                            thirdID__expectedToBeNew,
                            `${ new Array(FIXED_CHARACTERS_COUNT_IN_NANO_ID - 1).fill("A").join("") }D`
                          );
                        }
                      );

                    }
                  );

                }

              }
            );

          }
        ).

        catch(Logger.logPromiseError);

    Testing.afterEach(hooks?.afterEach);

    Testing.after(hooks?.afterAll);

  }

}

namespace AbandonedIDsCaseTester {

  export namespace InstanceCreator {

    export type Options = Readonly<{
      initialPositions: ReadonlyArray<string>;
      issuedButWillNotBeUsedIDs?: ReadonlySet<string>;
      forbiddenIDs?: ReadonlySet<string>;
    }>;

  }

}


export default AbandonedIDsCaseTester;
