import { TestRequestValidator } from '#validators/requests/test_request_validator';
import { test } from '@japa/runner';
// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

interface VineError {
  code: string;
  messages: { field: string; message: string; rule: string }[];
}

function isVineError(e: unknown): e is VineError {
  return typeof e === 'object' && e !== null && 'code' in e && (e as VineError).code === 'E_VALIDATION_ERROR';
}

async function expectValidationError(fn: () => Promise<unknown>, fieldName: string): Promise<void> {
  try {
    await fn();
    throw new Error(`Expected E_VALIDATION_ERROR on "${fieldName}" but no error was thrown`);
  } catch (e) {
    if (!isVineError(e)) {
      throw e;
    }
    const fieldError = e.messages?.find((m) => m.field === fieldName);
    if (!fieldError) {
      throw new Error(`Expected error on field "${fieldName}" but got: ${JSON.stringify(e.messages)}`);
    }
  }
}

// --------------------3-------------------------------------------------------
// TestRequestValidator
// ---------------------------------------------------------------------------

test.group('TestRequestValidator', () => {
  const validPayload = {
    name: 'John',
    email: 'example@example.com',
    age: 23,
    gender: 'male',
  };

  test('passes with minimum required fields', async ({ assert }) => {
    const result = await TestRequestValidator.validate(validPayload);
    assert.equal(result.name, 'John');
    assert.equal(result.age, 23);
    assert.equal(result.email, 'example@example.com');
  });

  test('passed with all optional fields populated', async ({ assert }) => {
    const result = await TestRequestValidator.validate({
      ...validPayload,
    });
    assert.equal(result.name, 'John');
    assert.equal(result.age, 23);
    assert.equal(result.email, 'example@example.com');
    assert.equal(result.gender, 'male');
  });

  test('fails when name is missing', async ({ assert }) => {
    const payload: Record<string, unknown> = { ...validPayload };
    delete payload['name'];
    await expectValidationError(() => TestRequestValidator.validate(payload), 'name');
    assert.isTrue(true);
  });

  test('fails when email is missing', async ({ assert }) => {
    const payload: Record<string, unknown> = { ...validPayload };
    delete payload['email'];
    await expectValidationError(() => TestRequestValidator.validate(payload), 'email');
    assert.isTrue(true);
  });

  test('fails when age is missing', async ({ assert }) => {
    const payload: Record<string, unknown> = { ...validPayload };
    delete payload['age'];
    await expectValidationError(() => TestRequestValidator.validate(payload), 'age');
    assert.isTrue(true);
  });

  test('fails when gender is missing', async ({ assert }) => {
    const payload: Record<string, unknown> = { ...validPayload };
    delete payload['gender'];
    await expectValidationError(() => TestRequestValidator.validate(payload), 'gender');
    assert.isTrue(true);
  });
});
