const tg = Telegram.WebApp;

export function useTelegram() {

	const onClose = () => {
		tg.close()
	}

	const onToggleButton = () => {
		if(tg.MainButton.isVisible) {
			tg.MainButton.hide();
		} else {
			tg.MainButton.show();
		}
	}

	const tgInit = () => {
		if (tg) {
			tg.ready()
			tg.BackButton.show()
		}
	}

	return {
		tgInit,
		onClose,
		onToggleButton,
		tg,
		user: tg.initDataUnsafe?.user,
		queryId: tg.initDataUnsafe?.query_id,
	}
}