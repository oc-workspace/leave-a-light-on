type Messages = { [key: string]: any };

const isObject = (value: unknown): value is Messages =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** 用译文覆盖中文底稿；尚未翻译的键回退到中文。 */
export function mergeMessages(base: Messages, override: Messages): Messages {
  const result: Messages = { ...base };
  for (const [key, value] of Object.entries(override)) {
    result[key] = isObject(value) && isObject(base[key]) ? mergeMessages(base[key], value) : value;
  }
  return result;
}
