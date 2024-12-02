import { Anchor, Button, CopyButton, Flex, Image } from "@mantine/core"
import cx from "clsx"
import { When } from "react-if"
import { useNavigate } from "react-router-dom"

import { EnvKeys } from "@/shared/constants/env.ts"
import { AppPages } from "@/shared/constants/routes.ts"
import { useViewerStore } from "@/shared/stores/viewer"

import { useGetMasterLinkQuery } from "../model/query"
import s from "./styles.module.scss"

export const InviteClient = () => {
	const navigate = useNavigate()

	const [webAppUser] = useViewerStore((s) => [s.webAppUser])
	const { data: link } = useGetMasterLinkQuery(webAppUser?.master_id)

	const handleShare = () => {
		if (navigator.share) {
			navigator
				.share({
					title: "",
					text: "",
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
				<Image
					withPlaceholder
					src={`${EnvKeys.VITE_HOST}master/${webAppUser?.master_id}/qr`}
					width={256}
					height={256}
				/>
				<When condition={link}>
					<Anchor className={s.link} href={link}>
						{link}
					</Anchor>
				</When>
				<Flex gap={12}>
					<CopyButton value={link!}>
						{({ copy }) => (
							<Button
								className={cx(s.btnFilled, s.small)}
								onClick={copy}
								disabled={!link}
							>
								Копировать
							</Button>
						)}
					</CopyButton>

					<Button
						className={cx(s.btnFilled, s.small)}
						onClick={handleShare}
						disabled={!link}
					>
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
