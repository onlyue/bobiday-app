// BobiDay 真实邮箱验证码登录 & 云同步配置（Supabase）
// 使用方式：前往 https://supabase.com 免费创建项目，把下面两个空字符串填上即可真正发邮件验证码
window.BobiDayAuth = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',
  isConfigured() {
    return Boolean(this.SUPABASE_URL.trim() && this.SUPABASE_ANON_KEY.trim());
  },
  async sendOtp(email) {
    if (!this.isConfigured()) throw new Error('未配置 Supabase');
    const resp = await fetch(`${this.SUPABASE_URL}/auth/v1/otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': this.SUPABASE_ANON_KEY
      },
      body: JSON.stringify({ email, create_user: true })
    });
    if (!resp.ok) throw new Error('邮件发送失败 (' + resp.status + ')');
    return true;
  },
  async verifyOtp(email, token) {
    if (!this.isConfigured()) throw new Error('未配置 Supabase');
    const resp = await fetch(`${this.SUPABASE_URL}/auth/v1/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': this.SUPABASE_ANON_KEY
      },
      body: JSON.stringify({ email, token, type: 'email' })
    });
    if (!resp.ok) throw new Error('验证码错误或已过期');
    return await resp.json();
  }
};
