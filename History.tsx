import { useHistory } from "@/hooks/use-descriptions";
import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { format } from "date-fns";
import { Loader2, Calendar, Tag, Layers, Search, Copy, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import type { GeneratedDescription } from "@shared/schema";

export default function History() {
  const { data: history, isLoading } = useHistory();
  const [search, setSearch] = useState("");
  
  const filteredHistory = history?.filter(item => 
    item.productName.toLowerCase().includes(search.toLowerCase()) ||
    item.platform.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="space-y-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-display font-bold text-foreground">Generation History</h1>
            <p className="text-muted-foreground">View and manage your past creations.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="Search history..." 
              className="pl-10 h-11 rounded-xl bg-card"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredHistory?.length === 0 ? (
          <div className="text-center py-20 bg-secondary/20 rounded-2xl border border-dashed border-border">
            <Layers className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No history found</h3>
            <p className="text-muted-foreground">Start generating descriptions to see them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHistory?.map((item) => (
              <HistoryCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

function HistoryCard({ item }: { item: GeneratedDescription }) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(item.description);
    setCopied(true);
    toast({ description: "Copied to clipboard" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group p-5 hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-primary/30 bg-card rounded-xl">
          <div className="flex justify-between items-start mb-4">
            <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
              {item.platform}
            </Badge>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {format(new Date(item.createdAt), "MMM d, yyyy")}
            </span>
          </div>
          
          <h3 className="font-display font-bold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {item.productName}
          </h3>
          
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 leading-relaxed">
            {item.description}
          </p>

          <div className="flex items-center gap-2 mt-auto pt-4 border-t border-border/50">
            <Tag className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">{item.tone}</span>
          </div>
        </Card>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col p-0 gap-0 overflow-hidden rounded-2xl border-border">
        <DialogHeader className="p-6 pb-4 border-b border-border bg-secondary/30">
          <div className="flex items-center justify-between gap-4 mr-8">
            <DialogTitle className="text-2xl font-display font-bold text-primary">
              {item.productName}
            </DialogTitle>
            <Badge variant="outline" className="shrink-0">{item.platform}</Badge>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {format(new Date(item.createdAt), "PPP")}
            </span>
            <span className="flex items-center gap-1.5">
              <Tag className="w-4 h-4" />
              {item.tone} Tone
            </span>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-2">Generated Description</h4>
              <div className="p-4 bg-secondary/20 rounded-xl border border-border">
                <p className="whitespace-pre-wrap text-base leading-relaxed">{item.description}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground mb-2">Key Features Used</h4>
              <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg border border-border/50">
                {item.features}
              </p>
            </div>
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border bg-card flex justify-end">
          <Button onClick={handleCopy} className="rounded-xl w-full sm:w-auto">
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" /> Copy to Clipboard
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
