using BugManagement.API.Models;
using BugManagement.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace BugManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BugController : ControllerBase
    {
        private readonly IBugService _bugService;
        private readonly ILogger<BugController> _logger;

        public BugController(IBugService bugService, ILogger<BugController> logger)
        {
            _bugService = bugService;
            _logger = logger;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Bug>>> GetBugs()
        {
            return Ok(await _bugService.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Bug>> GetBug(int id)
        {
            var bug = await _bugService.GetByIdAsync(id);
            if (bug == null) return NotFound();
            return Ok(bug);
        }

        [HttpPost]
        public async Task<ActionResult<Bug>> CreateBug(Bug bug)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var createdBug = await _bugService.CreateAsync(bug);
            return CreatedAtAction(nameof(GetBug), new { id = createdBug.Id }, createdBug);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBug(int id, Bug bug)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var success = await _bugService.UpdateAsync(id, bug);
            if (!success) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBug(int id)
        {
            var success = await _bugService.DeleteAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }

        [HttpGet("dashboard")]
        public async Task<ActionResult<DashboardStats>> GetDashboard()
        {
            return Ok(await _bugService.GetDashboardStatsAsync());
        }
    }
}
