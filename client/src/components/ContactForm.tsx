import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactInquirySchema } from "@shared/schema";
import type { InsertContactInquiry } from "@shared/schema";
import { useSubmitContact } from "@/hooks/use-contact";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [submitted, setSubmitted] = useState(false);
  
  const form = useForm<InsertContactInquiry>({
    resolver: zodResolver(insertContactInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      message: "",
    },
  });

  const onSubmit = async (data: InsertContactInquiry) => {
    try {
      const response = await fetch("https://formspree.io/f/xwvbgpdj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        form.reset();
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl shadow-2xl p-12 text-center space-y-6 animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send size={40} />
        </div>
        <h3 className="text-3xl font-extrabold text-slate-900">Mensagem enviada!</h3>
        <p className="text-slate-500 text-lg">Em breve entraremos em contato para transformar seu projeto em realidade.</p>
        <Button 
          onClick={() => setSubmitted(false)}
          className="bg-[#6a11cb] hover:bg-[#5a0eb1] text-white rounded-full px-8"
        >
          Enviar nova mensagem
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
      <h3 className="text-3xl font-extrabold text-[#0b1c2d] mb-3 tracking-tight">Solicite um Orçamento</h3>
      <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
        Preencha o formulário e nossa equipe entrará em contato em menos de 24 horas.
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700">Seu nome</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="João Silva" 
                    className="h-12 bg-gray-50 border-gray-200 focus:border-[#1e3a8a] focus:ring-[#1e3a8a]/10 rounded-xl" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">E-mail</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="joao@exemplo.com" 
                      type="email"
                      className="h-12 bg-gray-50 border-gray-200 focus:border-[#1e3a8a] focus:ring-[#1e3a8a]/10 rounded-xl" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="whatsapp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">WhatsApp (Opcional)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="(11) 99999-9999" 
                      className="h-12 bg-gray-50 border-gray-200 focus:border-[#1e3a8a] focus:ring-[#1e3a8a]/10 rounded-xl" 
                      value={field.value || ""} 
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700">Como podemos ajudar?</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Conte um pouco sobre o seu projeto..." 
                    className="min-h-[140px] resize-none bg-gray-50 border-gray-200 focus:border-[#1e3a8a] focus:ring-[#1e3a8a]/10 rounded-xl" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            disabled={form.formState.isSubmitting}
            className="w-full h-14 text-base font-semibold bg-[#1e3a8a] hover:bg-[#162d6b] text-white rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          >
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                Enviar Solicitação
                <Send className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
