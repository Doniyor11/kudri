import { Button, Drawer, Flex, Image, Text } from "@mantine/core"

import { useCompleteDrawerStore } from "@/features/complete-drawer/model"

import Logo from "@/shared/assets/images/logo-small.png"

import s from "./stryles.module.scss"

export const CompleteDrawer = () => {
	const [completeDrawer, setCompleteDrawer] = useCompleteDrawerStore((s) => [
		s.completeDrawer,
		s.setCompleteDrawer,
	])
	return (
		<Drawer
			opened={completeDrawer}
			padding={"20px 20px 30px"}
			size={"70%"}
			onClose={() => setCompleteDrawer(false)}
			position={"bottom"}
			classNames={{
				content: s.drawerRoot,
				close: s.drawerClose,
				body: s.drawerBody,
			}}
		>
			<Flex direction={"column"} h={"100%"}>
				<Flex
					direction={"column"}
					justify={"center"}
					align={"center"}
					h={"100%"}
					gap={18}
				>
					<Image src={Logo} width={115} />
					<Text className={s.drawerTxt}>
						Вы уверены, что завершили сеанс и клиент заплатил полную сумму?
					</Text>
				</Flex>
				<Button
					onClick={() => setCompleteDrawer(false)}
					className={s.btnFilled}
				>
					Уверен(а), завершить
				</Button>
			</Flex>
		</Drawer>
	)
}
