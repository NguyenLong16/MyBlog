using MyBlog.Data;
using MyBlog.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace MyBlog.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BlogController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BlogController(AppDbContext context)
        {
            _context = context;
        }

        // 1. GET: api/blog (Lấy danh sách)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BlogPost>>> GetPosts()
        {
            return await _context.BlogPosts.OrderByDescending(p => p.PublishedAt).ToListAsync();
        }

        // 2. GET: api/blog/5 (Lấy chi tiết)
        [HttpGet("{id}")]
        public async Task<ActionResult<BlogPost>> GetPost(int id)
        {
            var post = await _context.BlogPosts.FindAsync(id);
            if (post == null) return NotFound();
            return post;
        }

        // 3. POST: api/blog (Thêm mới)
        [HttpPost]
        public async Task<ActionResult<BlogPost>> CreatePost(BlogPost post)
        {
            post.PublishedAt = DateTime.Now; // Tự động lấy ngày giờ hiện tại
            _context.BlogPosts.Add(post);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPost), new { id = post.Id }, post);
        }

        // 4. PUT: api/blog/5 (Cập nhật)
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePost(int id, BlogPost post)
        {
            if (id != post.Id) return BadRequest();

            _context.Entry(post).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.BlogPosts.Any(e => e.Id == id)) return NotFound();
                else throw;
            }

            return NoContent();
        }

        // 5. DELETE: api/blog/5 (Xóa)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePost(int id)
        {
            var post = await _context.BlogPosts.FindAsync(id);
            if (post == null) return NotFound();

            _context.BlogPosts.Remove(post);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}