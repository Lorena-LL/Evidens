export interface ValidationError {
  field: string;
  message: string;
}

const isValidFloat = (value: string, maxDecimals = 10): boolean => {
  const regex = new RegExp(`^\\d+(\\.\\d{1,${maxDecimals}})?$`);
  return regex.test(value);
};

export const validateFloat = (
  value: string,
  min?: number,
  max?: number
): ValidationError | null => {
  if (!isValidFloat(value)) {
    return { field: "number", message: "Invalid number format" };
  }

  const num = parseFloat(value);

  if (min !== undefined && num < min) {
    return { field: "number", message: `Must be ≥ ${min}` };
  }

  if (max !== undefined && num > max) {
    return { field: "number", message: `Must be ≤ ${max}` };
  }

  return null;
};

export const sanitizeText = (input: string): string => {
  return input.trim().substring(0, 255);
};

export const validateResolution = (value: string): ValidationError | null => {
  const trimmed = value.trim();

  // matches: 640x640, 1920x1080
  const regex = /^\d+x\d+$/;

  if (!regex.test(trimmed)) {
    return {
      field: "resolution",
      message: "Format must be like 640x640",
    };
  }

  const [width, height] = trimmed.split("x").map(Number);

  if (width <= 0 || height <= 0) {
    return {
      field: "resolution",
      message: "Values must be greater than 0",
    };
  }

  if (width > 10000 || height > 10000) {
    return {
      field: "resolution",
      message: "Resolution too large",
    };
  }

  return null;
};

export const validateEpochBatch = (value: string): ValidationError | null => {
  const trimmed = value.trim();

  // matches: 12ep/bs3
  const regex = /^\d+ep\/bs\d+$/;

  if (!regex.test(trimmed)) {
    return {
      field: "epochBatch",
      message: "Format must be like 12ep/bs3",
    };
  }

  const match = trimmed.match(/^(\d+)ep\/bs(\d+)$/);
  if (!match) return null;

  const epochs = Number(match[1]);
  const batchSize = Number(match[2]);

  if (epochs <= 0) {
    return {
      field: "epochBatch",
      message: "Epochs must be greater than 0",
    };
  }

  if (batchSize <= 0) {
    return {
      field: "epochBatch",
      message: "Batch size must be greater than 0",
    };
  }

  return null;
};

export const validateUsername = (username: string): ValidationError | null => {
  const value = username.trim();

  if (!value) {
    return { field: "username", message: "Username is required" };
  }

  if (value.length < 3) {
    return { field: "username", message: "Username must be at least 3 characters" };
  }

  if (value.length > 20) {
    return { field: "username", message: "Username must be less than 20 characters" };
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
    return {
      field: "username",
      message: "Only letters, numbers, _ and - allowed in username",
    };
  }

  return null;
};

export const validateEmail = (email: string): ValidationError | null => {
  const value = email.trim().toLowerCase();

  if (!value) {
    return { field: "email", message: "Email is required" };
  }

  // simple email regex
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(value)) {
    return {
      field: "email",
      message: "Invalid email address",
    };
  }

  return null;
};

export const validatePassword = (password: string): ValidationError | null => {
  if (password.length < 6) {
    return { field: "password", message: "Password must be at least 6 characters" };
  }

  return null;
};