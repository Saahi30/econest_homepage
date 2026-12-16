import type { IncomingMessage, ServerResponse } from "node:http";
export function accounts(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
  payment?: NodeJS.ProcessEnv,
): Promise<void>;
