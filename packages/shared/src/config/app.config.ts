// src/config/app.config.ts — House Levi+ Backend

export const getCallbackUrl = (): string => {
  if (process.env.NODE_ENV === 'production') {
    return process.env.PESAPAL_CALLBACK_URL
        || process.env.PESAPAL_CALLBACK_URL_PROD
        || 'https://api.houselevi.com/billing/pesapal-webhook';
  }
  return process.env.PESAPAL_CALLBACK_URL_DEV || 'http://localhost:4000/billing/pesapal-webhook';
};

export const getFrontendUrl = (): string => {
  if (process.env.NODE_ENV === 'production') {
    return process.env.FRONTEND_URL || process.env.FRONTEND_URL_PROD || 'https://houselevi.com';
  }
  return process.env.FRONTEND_URL_LOCAL || 'http://localhost:5173';
};

export const getStoreFrontendUrl = (): string => {
  if (process.env.NODE_ENV === 'production') {
    return process.env.STORE_FRONTEND_URL || 'https://store.houselevi.com';
  }
  return process.env.STORE_FRONTEND_URL_LOCAL || 'http://localhost:3000';
};

export const getAdminFrontendUrl = (): string => {
  if (process.env.NODE_ENV === 'production') {
    return process.env.ADMIN_FRONTEND_URL || process.env.ADMIN_FRONTEND_URL_PROD || 'https://admin.houselevi.com';
  }
  return process.env.ADMIN_FRONTEND_URL_LOCAL || 'http://localhost:8080';
};

export const getBackendUrl = (): string => {
  if (process.env.NODE_ENV === 'production') {
    return process.env.BACKEND_URL || process.env.BACKEND_URL_PROD || 'https://api.houselevi.com';
  }
  return process.env.BACKEND_URL_LOCAL || 'http://localhost:4000';
};

export const isDevelopment = (): boolean => process.env.NODE_ENV === 'development';
export const isProduction  = (): boolean => process.env.NODE_ENV === 'production';

export const appConfig = () => ({
  nodeEnv:       process.env.NODE_ENV || 'development',
  isDevelopment: isDevelopment(),
  isProduction:  isProduction(),

  port: parseInt(process.env.PORT || '4000', 10),
  mongoUri: process.env.MONGO_URI,

  backendUrl:       getBackendUrl(),
  frontendUrl:      getFrontendUrl(),
  storeFrontendUrl: getStoreFrontendUrl(),
  adminFrontendUrl: getAdminFrontendUrl(),

  // Cross-subdomain cookie — shared across all *.houselevi.com
  cookie: {
    name:     'hl_auth',
    domain:   isProduction() ? '.houselevi.com' : undefined,
    httpOnly: true,
    secure:   isProduction(),
    sameSite: 'lax' as const,
    maxAge:   7 * 24 * 60 * 60 * 1000,
    path:     '/',
  },

  pesapal: {
    consumerKey:    process.env.PESAPAL_CONSUMER_KEY,
    consumerSecret: process.env.PESAPAL_CONSUMER_SECRET,
    apiUrl:         process.env.PESAPAL_API_URL || 'https://pay.pesapal.com/v3/api',
    callbackUrl:    getCallbackUrl(),
    ipnId:          process.env.PESAPAL_IPN_ID,
    merchantEmail:  process.env.PESAPAL_MERCHANT_EMAIL,
    redirectUrl: isProduction()
      ? (process.env.PESAPAL_REDIRECT_URL ?? 'https://store.houselevi.com/order/confirm')
      : (process.env.PESAPAL_REDIRECT_URL_DEV ?? 'http://localhost:3000/order/confirm'),
  },

  jwt: {
    secret:    process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  mail: {
    host:     process.env.MAIL_HOST,
    port:     parseInt(process.env.MAIL_PORT || '587', 10),
    secure:   process.env.MAIL_SECURE === 'true',
    user:     process.env.MAIL_USER,
    password: process.env.MAIL_PASSWORD,
    from:     process.env.MAIL_FROM,
    fromName: process.env.MAIL_FROM_NAME || 'House Levi+',
  },

  cloudflare: {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
    r2: {
      accessKeyId:     process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
      region:          process.env.CLOUDFLARE_R2_REGION || 'auto',
      publicUrl:       process.env.CLOUDFLARE_R2_PUBLIC_URL,
      buckets: {
        shop:      process.env.CLOUDFLARE_R2_BUCKET_SHOP,
        minisode:  process.env.CLOUDFLARE_R2_BUCKET_MINISODE,
        reelfilm:  process.env.CLOUDFLARE_R2_BUCKET_REELFILM,
        tvEpisode: process.env.CLOUDFLARE_R2_BUCKET_TV_EPISODE,
        movie:     process.env.CLOUDFLARE_R2_BUCKET_MOVIE,
        podcast:   process.env.CLOUDFLARE_R2_BUCKET_PODCAST,
        music:     process.env.CLOUDFLARE_R2_BUCKET_MUSIC,
        stageplay: process.env.CLOUDFLARE_R2_BUCKET_STAGEPLAY,
      },
    },
    stream: {
      apiUrl:    process.env.CLOUDFLARE_STREAM_API_URL,
      apiToken:  process.env.CLOUDFLARE_STREAM_API_TOKEN,
      uploadUrl: process.env.CLOUDFLARE_STREAM_UPLOAD_URL,
    },
  },

  corsOrigins: [
    'https://houselevi.com',
    'https://www.houselevi.com',
    'https://store.houselevi.com',
    'https://lifestyle.houselevi.com',
    'https://authorize.houselevi.com',
    'https://admin.houselevi.com',
    'https://api.houselevi.com',
    'http://localhost:3000',
    'http://localhost:3600',
    'http://localhost:3003',
    'http://localhost:3004',
    'http://localhost:4000',
    'http://localhost:5173',
    'http://localhost:8080',
    'http://localhost:8200',
  ].filter(Boolean),
});

export const logEnvironmentConfig = (logger?: any) => {
  const cfg = appConfig();
  const log = logger?.log || console.log;
  log('='.repeat(60));
  log('🏠 House Levi+ — Backend Configuration');
  log('='.repeat(60));
  log(`Environment:    ${cfg.nodeEnv}`);
  log(`Port:           ${cfg.port}`);
  log(`Backend URL:    ${cfg.backendUrl}`);
  log(`Store URL:      ${cfg.storeFrontendUrl}`);
  log(`PesaPal Hook:   ${cfg.pesapal.callbackUrl}`);
  log(`Cookie domain:  ${cfg.cookie.domain ?? 'localhost (dev)'}`);
  log('='.repeat(60));
};