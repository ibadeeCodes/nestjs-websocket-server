import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Ack = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const args = ctx.getArgs();
    // The acknowledgement callback is typically the last element in the args array
    const ackCallback = args.find((arg) => typeof arg === 'function');
    return ackCallback || (() => {});
  },
);
