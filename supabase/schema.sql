-- Student Task Tracker — run in Supabase SQL Editor
create table if not exists tasks (
  id bigint generated always as identity primary key,
  title text not null check (length(trim(title)) > 0),
  description text not null default '',
  priority text not null default 'Medium' check (priority in ('Low','Medium','High')),
  "dueDate" date not null,
  status text not null default 'Pending' check (status in ('Pending','Done')),
  created_at timestamptz not null default now()
);

insert into tasks (title, description, priority, "dueDate", status)
values
 ('Complete Web Technologies project', 'Finish CRUD application and report', 'High', current_date + 2, 'Pending'),
 ('Revise React components', 'Review props, state and useEffect', 'Medium', current_date + 3, 'Pending'),
 ('Submit lab documentation', 'Prepare screenshots and PDF', 'Low', current_date + 5, 'Done');
