import {zodResolver} from "@hookform/resolvers/zod"
import {useForm} from "react-hook-form"
import {z} from "zod"

import {Button} from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {Input} from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import {
    Textarea
} from "@/components/ui/textarea";

import {IWDGeneralInfoFormData} from "@/features/my-portfolio/interfaces";


const formSchema = z.object({
    username: z.string().min(2, {
        message: "Username must be at least 2 characters.",
    }),
})

interface WDGeneralInfoForm {
    formData: IWDGeneralInfoFormData;
    handleSetFormData: (value: any) => void;
    handleNextTab: () => void;
}

export default function WDGeneralInfoForm({formData, handleSetFormData, handleNextTab}: WDGeneralInfoForm) {
    const form = useForm({
        defaultValues: {
            name: formData.name,
            type: formData.type,
            description: formData.description,
        }
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        handleSetFormData(values as any);
        handleNextTab();
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit as any)} className="space-y-4">

                <FormField
                    control={form.control}
                    name="name"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Project Name</FormLabel>
                            <FormControl>
                                <Input
                                    className="bg-white dark:bg-neutral-700"
                                    placeholder="Enter your project name"

                                    type=""
                                    {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="type"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger
                                        className="bg-white dark:bg-neutral-700"
                                    >
                                        <SelectValue placeholder="Select a type"/>
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-white dark:bg-neutral-700">
                                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                                    <SelectItem value="business">Business Website</SelectItem>
                                    <SelectItem value="portfolio">Portfolio</SelectItem>
                                    <SelectItem value="blog">Blog</SelectItem>
                                    <SelectItem value="web-portal">Web Portal</SelectItem>
                                    <SelectItem value="other">other</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="description"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea
                                    className="bg-white dark:bg-neutral-700"
                                    placeholder="Some basic infomation about what you are building"
                                    rows={5}
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <Button className="flex ml-auto hover:bg-neutral-700" variant="outline" type="submit">Next</Button>
            </form>
        </Form>
    )
}
