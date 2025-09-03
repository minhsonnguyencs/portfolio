import {HoverEffect} from "@/components/ui/card-hover-effect";

export default function HoverCard() {
    return (
        <div className="max-w-5xl mx-auto px-8">
            <HoverEffect items={projects}/>
        </div>
    );
}
export const projects = [
    {
        name: "astrax",
        image: "https://market-resized.envatousercontent.com/themeforest.net/files/596652183/AstraX_HTML_Preview.__large_preview.png?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=06bb9171f9b0d2703fcb368daf1bd67a4bd1c00d2fe5f9455de3fafac81282c9",
        link: "https://preview.themeforest.net/item/astrax-the-multipurpose-nextjs-template/full_screen_preview/57476273",
    },
    {
        name: "resonance",
        image: "https://market-resized.envatousercontent.com/themeforest.net/files/587800685/preview.__large_preview.jpg?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=15e527914eaa52b29a30816b91166b0a728a3b8ec7ccf56fc44b6974f63ce81e",
        link: "https://preview.themeforest.net/item/resonance-multipurpose-onemulti-page-react-nextjs-template/full_screen_preview/53612924",
    },
    {
        name: "vince",
        image: "https://market-resized.envatousercontent.com/themeforest.net/files/631146618/Preview.__large_preview.png?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=fc4cc62720cb28c1d0c31d5ea44747b063c456ed1214a51a9cc66ebc9ee367b8",
        link: "https://preview.themeforest.net/item/vince-multipurpose-ecommerce-html5-template/full_screen_preview/57202368",
    },
    {
        name: "isomorphic",
        image: "https://market-resized.envatousercontent.com/themeforest.net/files/560930117/01_preview.__large_preview.png?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=45bddd61a4b924ebb71e73c1920d69ab618c9e5fb20cfbcf0b9a75b5f576a3c3",
        link: "https://preview.themeforest.net/item/isomorphic-react-redux-admin-dashboard/full_screen_preview/20262330",
    },
    {
        name: "superprops",
        image: "https://market-resized.envatousercontent.com/themeforest.net/files/396727736/preview/00_preview.__large_preview.png?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=877807ef90f7d0f38e23858861d7630bbee25b3c57b9eed24acdbadb8aa2b063",
        link: "https://preview.themeforest.net/item/react-next-modern-landing-page-template/full_screen_preview/23169879",
    },
    {
        name: "pickbazar",
        image: "https://market-resized.envatousercontent.com/themeforest.net/files/479629156/02_preview.__large_preview.png?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=1711e43de2b669902d741f5b66b797d505f010d7687c70f1624a3c611161f028",
        link: "https://preview.themeforest.net/item/pickbazar-react-graphql-ecommerce-template/full_screen_preview/25283305",
    },
];
