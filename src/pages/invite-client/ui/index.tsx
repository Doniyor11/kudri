import { Anchor, Button, CopyButton, Flex } from "@mantine/core"
import cx from "clsx"
import { QRCodeCanvas } from "qrcode.react"
import { useNavigate } from "react-router-dom"

import { AppPages } from "@/shared/constants/routes.ts"

import s from "./styles.module.scss"

const InviteClient = () => {
	const navigate = useNavigate()
	const link = "https://t.me/PepsGameBot/app?startapp=1460617279"
	const handleShare = () => {
		if (navigator.share) {
			navigator
				.share({
					title: "Peps Game Bot",
					text: "Check out this link!",
					url: link,
				})
				.then(() => console.log("Link shared successfully!"))
				.catch((error) => console.error("Error sharing:", error))
		} else {
			alert("Sharing not supported in this browser.")
		}
	}
	return (
		<div className={cx(s.sectionWrapper, "container")}>
			<div className={s.content}>
				<QRCodeCanvas value={link} size={256} />
				<Anchor className={s.link} href={link}>
					{link}
				</Anchor>
				<Flex gap={12}>
					<CopyButton value={link}>
						{({ copy }) => (
							<Button className={cx(s.btnFilled, s.small)} onClick={copy}>
								Копировать
							</Button>
						)}
					</CopyButton>

					<Button className={cx(s.btnFilled, s.small)} onClick={handleShare}>
						Поделиться
					</Button>
				</Flex>
			</div>
			<Button
				className={s.btnFilled}
				onClick={() => navigate(AppPages.RecordsPage)}
			>
				Назад
			</Button>
		</div>
	)
}

export default InviteClient
