import { type HttpContext } from '@adonisjs/core/http';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RequestValidator = (validatorObject: any) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return function (_target: any, _propertyKey: string, descriptor: PropertyDescriptor): any {
    const originalMethod = descriptor.value;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    descriptor.value = async function (...args: any[]): Promise<any> {
      const ctx = args[0] as HttpContext;
      if (ctx?.request) {
        await validatorObject.validate(ctx.request.all());
      }
      return originalMethod.apply(this, args);
    };
    return descriptor;
  };
};
export default RequestValidator;
