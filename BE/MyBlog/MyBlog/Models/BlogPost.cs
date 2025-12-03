namespace MyBlog.Models
{
    public class BlogPost
    {
        public int Id { get; set; } 
        public string Title { get; set; } = string.Empty;
        public string Excerpt { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public string coverImage { get; set; } = string.Empty;
        public DateTime PublishedAt { get; set; } = DateTime.Now;
        public string Tags { get; set; } = string.Empty;

    }
}
