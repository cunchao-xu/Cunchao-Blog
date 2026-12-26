import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "友链与收藏",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "建站时参考过的博客和文档，按主题筛选。收录仅代表个人收藏。",

	// 是否显示底部自定义内容（friends.mdx 中的内容）
	showCustomContent: false,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	showComment: false,

	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	randomizeSort: false,
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		title: "夏夜流萤",
		desc: "Firefly 主题作者的个人博客",
		siteurl: "https://blog.cuteleaf.cn/",
		tags: ["个人博客"],
		imgurl: "/marks/summer.svg",
		enabled: true,
		weight: 10,
	},
	{
		title: "皮梦の茶馆",
		desc: "看看同一套主题如何做出不同的友链页面",
		siteurl: "https://blog.07210700.xyz/",
		tags: ["个人博客"],
		imgurl: "/marks/tea.svg",
		enabled: true,
		weight: 9,
	},
	{
		title: "Daniel 兔兔",
		desc: "微信自动登录工具的开发记录",
		siteurl: "https://danieluu.top/",
		tags: ["个人博客"],
		imgurl: "/marks/rabbit.svg",
		enabled: true,
		weight: 8,
	},
	{
		title: "Firefly 中文文档",
		desc: "配置主题、撰写文章与合并上游更新",
		siteurl: "https://docs-firefly.cuteleaf.cn/zh/",
		tags: ["建站文档"],
		imgurl: "/marks/firefly.svg",
		enabled: true,
		weight: 7,
	},
	{
		title: "Astro 中文文档",
		desc: "从内容集合到静态部署",
		siteurl: "https://docs.astro.build/zh-cn/",
		tags: ["建站文档"],
		imgurl: "/marks/astro.svg",
		enabled: true,
		weight: 6,
	},
];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
