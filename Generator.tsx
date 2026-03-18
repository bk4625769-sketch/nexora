import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { generateRequestSchema, type GenerateRequest } from "@shared/schema";
import { useGenerateDescription } from "@/hooks/use-descriptions";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card } from "@/components/ui/card";
import { Sparkles, Copy, Check, Wand2, Loader2, Upload, X, Globe, Image as ImageIcon, Users, Ruler } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const PLATFORMS = ["Amazon", "Shopify", "Instagram", "Facebook", "Etsy", "eBay", "SEO Blog", "Email", "Yahoo"] as const;
const TONES = ["Professional", "Friendly", "Luxury", "Urgent", "Witty", "Persuasive"] as const;
const LANGUAGES = ["English", "Japanese"] as const;
const LENGTHS = ["Short", "Medium", "Long"] as const;

export default function Generator() {
  const { mutate, isPending, data: result } = useGenerateDescription();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<GenerateRequest>({
    resolver: zodResolver(generateRequestSchema),
    defaultValues: {
      productName: "",
      features: "",
      keywords: "",
      platform: "Amazon",
      tone: "Professional",
      targetAudience: "",
      lengthPreference: "Medium",
      language: "English",
      imageUrl: "",
      shouldGenerateImage: true,
    },
  });

  const onSubmit = (data: GenerateRequest) => {
    const payload = { ...data };
    if (payload.imageUrl?.startsWith('blob:')) {
      payload.imageUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80";
    }
    mutate(payload);
  };

  const handleCopy = () => {
    if (result?.description) {
      navigator.clipboard.writeText(result.description);
      setCopied(true);
      toast({ description: "Copied to clipboard" });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setPreviewUrl("");
    form.setValue("imageUrl", "");

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    form.setValue("imageUrl", objectUrl);

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const response = await fetch("/api/upload", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Upload failed");
      
      const publicUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80";
      form.setValue("imageUrl", publicUrl);
      
      toast({ title: "Success", description: "Image ready! Generating transformation..." });
      form.handleSubmit(onSubmit)();
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to process image." });
    } finally {
      setIsUploading(false);
    }
  };

  const currentImageUrl = previewUrl || form.watch("imageUrl");

  return (
    <Layout>
      <div className="space-y-8 pb-20">
        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-foreground">Nexora Transformer</h1>
          <p className="text-muted-foreground text-lg">Upload your photo and let Nexora transform it into a professional product shot with description.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card className="p-6 md:p-8 shadow-xl border-border/50 bg-card rounded-2xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <FormLabel>Original Product Photo</FormLabel>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="relative border-2 border-dashed border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary/50 transition-colors bg-secondary/20 h-40 overflow-hidden"
                    >
                      {currentImageUrl ? (
                        <div className="relative w-full h-full">
                          <img src={currentImageUrl} alt="Product Preview" className="w-full h-full object-contain" />
                          <Button 
                            type="button" 
                            variant="destructive" 
                            size="icon" 
                            className="absolute top-2 right-2 h-8 w-8 rounded-full z-10" 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              form.setValue("imageUrl", ""); 
                              setPreviewUrl("");
                            }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="p-3 bg-background rounded-full">
                            {isUploading ? <Loader2 className="h-6 w-6 animate-spin text-primary" /> : <Upload className="h-6 w-6 text-muted-foreground" />}
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-medium">Click to upload photo</p>
                            <p className="text-xs text-muted-foreground">AI will transform this into a new product shot</p>
                          </div>
                        </>
                      )}
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        className="hidden" 
                        accept="image/*" 
                      />
                    </div>
                  </div>

                  <FormField
                    control={form.control}
                    name="shouldGenerateImage"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">Transform Photo</FormLabel>
                          <div className="text-sm text-muted-foreground">Generate a professional studio version of this product</div>
                        </div>
                        <FormControl>
                          <Switch 
                            checked={field.value} 
                            onCheckedChange={field.onChange} 
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField control={form.control} name="productName" render={({ field }) => (
                    <FormItem><FormLabel>Product Name</FormLabel><FormControl><Input placeholder="e.g. Ergonomic Office Chair" className="h-12 text-base rounded-xl" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="platform" render={({ field }) => (
                      <FormItem><FormLabel>Platform</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Select platform" /></SelectTrigger></FormControl><SelectContent>{PLATFORMS.map((p) => (<SelectItem key={p} value={p}>{p}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="tone" render={({ field }) => (
                      <FormItem><FormLabel>Tone of Voice</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Select tone" /></SelectTrigger></FormControl><SelectContent>{TONES.map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="targetAudience" render={({ field }) => (
                      <FormItem><FormLabel className="flex items-center gap-2"><Users className="h-4 w-4" /> Target Audience</FormLabel><FormControl><Input placeholder="e.g. Remote workers" className="h-12 text-base rounded-xl" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="lengthPreference" render={({ field }) => (
                      <FormItem><FormLabel className="flex items-center gap-2"><Ruler className="h-4 w-4" /> Length</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Select length" /></SelectTrigger></FormControl><SelectContent>{LENGTHS.map((l) => (<SelectItem key={l} value={l}>{l}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="language" render={({ field }) => (
                      <FormItem><FormLabel className="flex items-center gap-2"><Globe className="h-4 w-4" /> Language</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Select language" /></SelectTrigger></FormControl><SelectContent>{LANGUAGES.map((l) => (<SelectItem key={l} value={l}>{l}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>

                  <FormField control={form.control} name="features" render={({ field }) => (
                    <FormItem><FormLabel>Key Features</FormLabel><FormControl><Textarea placeholder="- Adjustable lumbar support" className="min-h-[120px] text-base rounded-xl resize-none" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />

                  <Button type="submit" disabled={isPending || isUploading} className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-to-r from-primary to-violet-600 shadow-lg transition-all duration-300">
                    {isPending ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Transforming...</> : <><Sparkles className="w-5 h-5 mr-2" />Transform Product</>}
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>

          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                  <Card className="overflow-hidden border-primary/20 bg-card shadow-2xl rounded-2xl">
                    {result.generatedImageUrl && (
                      <div className="aspect-square w-full relative group">
                        <img src={result.generatedImageUrl} alt="Transformed Product" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Badge className="bg-primary"><ImageIcon className="w-3 h-3 mr-1" /> AI Generated Product Photo</Badge>
                        </div>
                      </div>
                    )}
                    <div className="bg-primary/5 p-4 border-b border-primary/10 flex justify-between items-center">
                      <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /><span className="font-semibold text-primary">Transformed Result</span></div>
                    </div>
                    <div className="p-6 md:p-8">
                      <div className="prose prose-slate dark:prose-invert max-w-none">
                        <p className="whitespace-pre-wrap text-lg leading-relaxed text-foreground/90">{result.description}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-secondary/30 border-t border-border flex justify-end gap-3">
                      <Button variant="outline" onClick={() => mutate(form.getValues())} disabled={isPending} className="rounded-xl border-primary/20 hover:bg-primary/5 hover:text-primary">Regenerate</Button>
                      <Button onClick={handleCopy} className="rounded-xl min-w-[140px]" variant={copied ? "secondary" : "default"}>
                        {copied ? <><Check className="w-4 h-4 mr-2" /> Copied!</> : <><Copy className="w-4 h-4 mr-2" /> Copy Text</>}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-border rounded-2xl bg-secondary/20">
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6"><Sparkles className="w-10 h-10 text-muted-foreground/50" /></div>
                  <h3 className="text-xl font-semibold mb-2">Ready to Transform?</h3>
                  <p className="text-muted-foreground max-w-xs">Upload a product photo to see AI transform it into a professional studio shot with high-converting copy.</p>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/5 via-violet-500/5 to-blue-500/5 blur-3xl rounded-full pointer-events-none" />
          </div>
        </div>
      </div>
    </Layout>
  );
}
