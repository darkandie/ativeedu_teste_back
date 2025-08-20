import { applyDecorators } from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse } from "@nestjs/swagger";

export const ApiDoc = (options: {
  summary: string;
  body?: any;
  successStatus?: number;
  successDescription?: string;
}) => {
  const decorators = [ApiOperation({ summary: options.summary })];

  if (options.body) {
    decorators.push(ApiBody({ type: options.body }));
  }

  if (options.successStatus) {
    decorators.push(
      ApiResponse({
        status: options.successStatus,
        description: options.successDescription,
      }),
    );
  }

  return applyDecorators(...decorators);
};