// Netlify Identity 事件函数：用户注册成功时自动分配角色。
// 文件名 identity-signup 会被 Netlify 在 signup 事件自动触发。
// 返回 app_metadata.roles 会写入用户 JWT，供 _redirects 的 Role= 规则使用。
export default async (req) => {
  const body = await req.json().catch(() => ({}));
  const user = body.user || {};
  const email = (user.email || '').toLowerCase();
  const ownerEmail = 'lazzya7644@gmail.com';

  // 站长邮箱自动获得 admin(可进后台) + viewer(可看内容)；其他人只给 viewer(可看内容)
  const roles = email === ownerEmail ? ['admin', 'viewer'] : ['viewer'];

  return Response.json({
    app_metadata: {
      ...(user.app_metadata || {}),
      roles,
    },
  });
};
