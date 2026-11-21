import React, { useEffect, useState } from 'react';
import { Mail, Check, RotateCcw, Trash2, Search, Loader2 } from 'lucide-react';
import { adminService } from '../services/adminService';
import { IContactMessage } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const AdminMessages: React.FC = () => {
  const [messages, setMessages] = useState<IContactMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');

  const loadMessages = async () => {
    try {
      setLoading(true);
      const data = await adminService.getContactMessages();
      setMessages(data.messages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleToggleRead = async (id: string, currentReadStatus: boolean) => {
    try {
      await adminService.toggleMessageRead(id, !currentReadStatus);
      await loadMessages();
    } catch (err: any) {
      alert(err.message || 'Failed to update message');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete inquiry from ${name}?`)) return;
    try {
      await adminService.deleteContactMessage(id);
      await loadMessages();
    } catch (err: any) {
      alert(err.message || 'Failed to delete message');
    }
  };

  const filteredMessages = messages.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Recruiter Inquiries</h1>
          <p className="text-xs text-muted mt-1">
            Read messages received from the public contact form. Protected by rate limiting and MongoDB storage.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#11131B] border border-border text-xs focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : filteredMessages.length === 0 ? (
        <Card className="p-8 text-center text-xs text-muted">
          No inquiries found matching your query.
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredMessages.map((msg) => (
            <Card
              key={msg._id}
              className={`p-5 space-y-3 transition-colors ${
                !msg.isRead ? 'border-primary/40 bg-[#171A24]' : 'bg-[#11131B]/70'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      !msg.isRead
                        ? 'bg-primary/20 text-primary border border-primary/40'
                        : 'bg-white/5 text-muted'
                    }`}
                  >
                    {msg.name.substring(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{msg.name}</span>
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-xs text-secondary hover:underline"
                      >
                        {msg.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  {!msg.isRead && (
                    <Badge variant="warning" size="sm">
                      New
                    </Badge>
                  )}
                  <span className="text-muted text-[11px]">
                    {new Date(msg.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-foreground mb-1">Subject: {msg.subject}</h4>
                <p className="text-xs text-muted leading-relaxed whitespace-pre-line bg-[#11131B] p-3 rounded-xl border border-border">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleToggleRead(msg._id, msg.isRead)}
                  className="text-xs p-1.5"
                  leftIcon={msg.isRead ? <RotateCcw className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                >
                  {msg.isRead ? 'Mark Unread' : 'Mark Read'}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(msg._id, msg.name)}
                  className="text-xs text-danger hover:bg-danger/10 p-1.5"
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
