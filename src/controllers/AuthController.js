const bcrypt = require('bcryptjs');
const { User } = require('../models');

module.exports = {
  loginForm(req, res) {
    if (req.session.user) return res.redirect('/dashboard');
    res.render('login', { title: 'Login – Suporte TI – UNINORTE', success: req.query.success });
  },

  login: async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.render('login', { title: 'Login – Suporte TI – UNINORTE', error: 'Credenciais inválidas' });
    const ok = bcrypt.compareSync(password, user.password_hash);
    if (!ok) return res.render('login', { title: 'Login – Suporte TI – UNINORTE', error: 'Credenciais inválidas' });
    req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    res.redirect('/dashboard');
  },

  logout(req, res) {
    req.session.destroy(() => res.redirect('/login'));
  },

  registerForm(req, res) {
    res.render('register', { title: 'Cadastro – Suporte TI – UNINORTE' });
  },

  register: async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
      const exists = await User.findOne({ where: { email } });
      if (exists) {
        return res.render('register', { 
          title: 'Cadastro – Suporte TI – UNINORTE', 
          error: 'E-mail já cadastrado' 
        });
      }
      const password_hash = bcrypt.hashSync(password, 10);
      await User.create({ name, email, password_hash, role: role || 'comum' });
      res.redirect('/login?success=1');
    } catch (error) {
      res.render('register', { 
        title: 'Cadastro – Suporte TI – UNINORTE', 
        error: 'Erro ao cadastrar usuário' 
      });
    }
  }
};
