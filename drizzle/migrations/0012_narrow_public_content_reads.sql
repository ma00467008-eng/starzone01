DROP POLICY IF EXISTS "read content" ON public.content;
CREATE POLICY "read content"
ON public.content
FOR SELECT
TO anon, authenticated
USING (key = ANY (ARRAY[
  'nav.home', 'nav.promo', 'nav.chat', 'nav.earn', 'nav.account',
  'common.coins', 'common.play', 'common.save', 'common.cancel', 'common.close',
  'common.submit', 'common.loading', 'common.empty', 'common.back', 'common.rules',
  'common.history', 'common.login_required', 'virtual.note',
  'auth.login', 'auth.register', 'auth.phone', 'auth.password', 'auth.confirm',
  'auth.mismatch', 'auth.forgot', 'auth.recover', 'auth.recovery_code',
  'auth.new_password', 'auth.welcome', 'auth.tagline', 'auth.save_code',
  'auth.save_code_desc', 'auth.continue', 'captcha.title', 'captcha.hint', 'captcha.fail',
  'home.announcement', 'home.featured', 'home.all_games', 'home.recent',
  'home.popular', 'home.community', 'home.add_coins', 'promo.title', 'popup.dont_remind',
  'chat.title', 'chat.subtitle', 'chat.placeholder', 'chat.empty',
  'acc.uid', 'acc.balance', 'acc.edit', 'acc.notifications', 'acc.history', 'acc.stats',
  'acc.security', 'acc.support', 'acc.earn', 'earn.title', 'earn.invite_code_opt',
  'earn.my_code', 'earn.link', 'earn.copy', 'earn.copied', 'earn.total',
  'earn.claimable', 'earn.claim', 'earn.today', 'earn.yesterday', 'earn.team',
  'earn.direct', 'earn.new_today', 'earn.deposit_users', 'earn.deposit_amount',
  'earn.bet_amount', 'earn.bet_today', 'earn.level', 'earn.rate', 'earn.members',
  'earn.joined', 'earn.rules', 'earn.rules_body', 'acc.gift', 'acc.language',
  'acc.settings', 'acc.transactions', 'acc.logout', 'acc.admin', 'acc.username',
  'acc.avatar', 'acc.change_password', 'acc.current_password', 'coins.title',
  'coins.choose', 'coins.custom', 'coins.note', 'coins.request', 'coins.my_requests',
  'coins.sent', 'coins.tab_add', 'coins.tab_deduct', 'coins.deduct_amount',
  'coins.amount', 'coins.balance_label', 'coins.instructions', 'deduct.instructions',
  'deduct.instructions_ph', 'coins.screenshot', 'coins.screenshot_add',
  'coins.instructions_ph', 'coins.instructions_required', 'coins.invalid_amount',
  'coins.request_deduct', 'coins.my_deductions', 'coins.deduct_sent', 'acc.uid_copied',
  'earn.uid', 'status.pending', 'status.approved', 'status.rejected', 'status.open',
  'status.closed', 'stats.played', 'stats.won', 'stats.lost', 'stats.rate',
  'support.faq', 'support.not_helpful', 'support.create', 'support.subject',
  'support.description', 'support.my_tickets', 'support.reply', 'gift.title',
  'gift.placeholder', 'gift.redeem', 'gift.available', 'settings.sound',
  'settings.notifications', 'settings.animations', 'settings.privacy', 'settings.terms',
  'settings.privacy_text', 'settings.terms_text', 'game.stake', 'game.bet',
  'game.cashout', 'game.start', 'game.win', 'game.lose', 'game.round',
  'game.my_history', 'game.results', 'game.trend', 'game.big', 'game.small',
  'game.red', 'game.green', 'game.violet', 'game.time_left', 'game.auto_cashout',
  'game.flew_away', 'game.mines', 'game.difficulty', 'game.go', 'game.target',
  'game.roll', 'game.drop', 'game.unavailable', 'game.congrats', 'game.sorry',
  'game.bonus', 'game.lost', 'game.auto_close', 'game.waiting', 'game.bet_placed',
  'footer.text', 'home.support', 'social.wa_support', 'social.tg_support',
  'social.wa_channel', 'social.tg_channel', 'chat.send', 'chat.image', 'chat.new',
  'acc.profile', 'acc.password_changed', 'acc.must_change', 'common.saved',
  'common.view', 'notif.mark_read', 'tx.title', 'gift.done', 'support.sent',
  'game.name', 'game.result', 'game.date', 'stats.by_game', 'settings.language'
]::text[]));

DROP POLICY IF EXISTS "read settings" ON public.site_settings;
CREATE POLICY "read settings"
ON public.site_settings
FOR SELECT
TO anon, authenticated
USING (key = ANY (ARRAY['announcement', 'coins', 'site', 'social']::text[]));