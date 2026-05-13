using Asp.Versioning;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using PersonApp.API.Contracts;
using PersonApp.Application.Contacts;
using PersonApp.Application.Contacts.Commands;
using PersonApp.Application.Contacts.Queries;

namespace PersonApp.API.Controllers;

[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/contacts")]
public class ContactsController(IMediator mediator) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<ContactDto>>> GetAll(CancellationToken cancellationToken)
    {
        var result = await mediator.Send(new GetAllContactsQuery(), cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ContactDto>> GetById([FromRoute] Guid id, CancellationToken cancellationToken)
    {
        var result = await mediator.Send(new GetContactByIdQuery(id), cancellationToken);

        if (result == null)
            return NotFound();

        return Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<Guid>> Create([FromBody] CreateContactRequest request, CancellationToken cancellationToken)
    {
        var command = new CreateContactCommand(request.FirstName, request.Surname, request.DateOfBirth, request.Address, request.PhoneNumber, request.Iban);

        var id = await mediator.Send(command, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id }, id);
    }

    [HttpPatch("{id:guid}")]
    public async Task<IActionResult> Update([FromRoute] Guid id, [FromBody] UpdateContactRequest request, CancellationToken cancellationToken)
    {
        await mediator.Send(new UpdateContactCommand(id, request.FirstName, request.Surname, request.DateOfBirth, request.Address, request.PhoneNumber, request.Iban), cancellationToken);
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        await mediator.Send(new DeleteContactCommand(id), cancellationToken);
        return NoContent();
    }
}
