using BugManagement.API.Models;
using Microsoft.EntityFrameworkCore;
using BugManagement.API.Data;

namespace BugManagement.API.Services
{
    public interface IBugService
    {
        Task<IEnumerable<Bug>> GetAllAsync();
        Task<Bug?> GetByIdAsync(int id);
        Task<Bug> CreateAsync(Bug bug);
        Task<bool> UpdateAsync(int id, Bug bug);
        Task<bool> DeleteAsync(int id);
        Task<DashboardStats> GetDashboardStatsAsync();
    }

    public class BugService : IBugService
    {
        private readonly AppDbContext _context;
        private readonly ILogger<BugService> _logger;

        public BugService(AppDbContext context, ILogger<BugService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<IEnumerable<Bug>> GetAllAsync()
        {
            return await _context.Bugs
                .OrderByDescending(b => b.CreatedDate)
                .ToListAsync();
        }

        public async Task<Bug?> GetByIdAsync(int id)
        {
            return await _context.Bugs.FindAsync(id);
        }

        public async Task<Bug> CreateAsync(Bug bug)
        {
            bug.CreatedDate = DateTime.UtcNow;
            bug.UpdatedDate = DateTime.UtcNow;
            _context.Bugs.Add(bug);
            await _context.SaveChangesAsync();
            return bug;
        }

        public async Task<bool> UpdateAsync(int id, Bug bug)
        {
            var existingBug = await _context.Bugs.FindAsync(id);
            if (existingBug == null) return false;

            existingBug.Title = bug.Title;
            existingBug.Description = bug.Description;
            existingBug.Status = bug.Status;
            existingBug.UpdatedDate = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var bug = await _context.Bugs.FindAsync(id);
            if (bug == null) return false;

            _context.Bugs.Remove(bug);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<DashboardStats> GetDashboardStatsAsync()
        {
            var bugs = await _context.Bugs.ToListAsync();
            return new DashboardStats
            {
                TotalBugs = bugs.Count,
                OpenCount = bugs.Count(b => b.Status == BugStatus.Open),
                WorkInProgressCount = bugs.Count(b => b.Status == BugStatus.WorkInProgress),
                HoldCount = bugs.Count(b => b.Status == BugStatus.Hold),
                ClosedCount = bugs.Count(b => b.Status == BugStatus.Closed),
                RejectedCount = bugs.Count(b => b.Status == BugStatus.Rejected)
            };
        }
    }
}
